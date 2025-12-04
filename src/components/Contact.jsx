import * as React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Upload, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const budgetRanges = [
  "Under $5,000",
  "$5,000 - $15,000",
  "$15,000 - $30,000",
  "$30,000 - $50,000",
  "$50,000+",
];

const services = [
  "Custom Web Development",
  "SaaS Platform Development",
  "ERP/CRM Solutions",
  "E-commerce Development",
  "Full-Stack Development",
  "Cloud Solutions",
  "Mobile Development",
  "Consulting",
];

export function Contact() {
  const [formData, setFormData] = React.useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
    description: "",
    files: [],
  });

  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleInputChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleFileUpload = (e) => {
    if (e.target.files) {
      setFormData((prev) => ({
        ...prev,
        files: Array.from(e.target.files),
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Reset form
    setFormData({
      name: "",
      company: "",
      email: "",
      phone: "",
      service: "",
      budget: "",
      description: "",
      files: [],
    });

    setIsSubmitting(false);
    alert("Thank you! We'll get back to you within 24 hours.");
  };

  return (
    <section id="contact" className="min-h-screen py-12 px-4 sm:py-16">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16 px-2"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4">
            Let's Build Something{" "}
            <span className="gradient-text">Amazing Together</span>
          </h2>

          <p className="text-sm sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to transform your business with cutting-edge technology? Get
            in touch and let's discuss your project requirements.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 lg:space-y-8"
          >
            <div className="glass rounded-xl p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">
                Get in Touch
              </h3>

              <div className="space-y-4 text-sm sm:text-base">
                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-primary mr-3" />
                  <span>hello@minidev.agency</span>
                </div>

                <div className="flex items-center">
                  <Phone className="h-5 w-5 text-primary mr-3" />
                  <span>+1 (555) 123-4567</span>
                </div>

                <div className="flex items-center">
                  <MapPin className="h-5 w-5 text-primary mr-3" />
                  <span>San Francisco, CA</span>
                </div>
              </div>
            </div>

            <div className="glass rounded-xl p-4 sm:p-6">
              <div className="flex items-center mb-3 sm:mb-4">
                <Shield className="h-5 w-5 text-accent mr-2" />
                <span className="font-semibold">Privacy & Security</span>
              </div>

              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Your information is secure with us. We use industry-standard
                encryption and never share your data with third parties.
              </p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <form
              onSubmit={handleSubmit}
              className="glass rounded-xl  space-y-6"
            >
              {/* Name + Company */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="company">Company/Organization</Label>
                  <Input
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="mt-1"
                  />
                </div>
              </div>

              {/* Email + Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 123-4567"
                    className="mt-1"
                  />
                </div>
              </div>

              {/* Service + Budget */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Service Needed *</Label>
                  <Select
                    value={formData.service}
                    onValueChange={(value) =>
                      setFormData((prev) => ({ ...prev, service: value }))
                    }
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>

                    <SelectContent>
                      {services.map((service) => (
                        <SelectItem key={service} value={service}>
                          {service}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Project Budget</Label>
                  <Select
                    value={formData.budget}
                    onValueChange={(value) =>
                      setFormData((prev) => ({ ...prev, budget: value }))
                    }
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select budget range" />
                    </SelectTrigger>

                    <SelectContent>
                      {budgetRanges.map((range) => (
                        <SelectItem key={range} value={range}>
                          {range}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Project Description */}
              <div>
                <Label htmlFor="description">Project Description *</Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className="mt-1"
                  placeholder="Tell us about your project requirements, goals, and timeline..."
                />
              </div>

              {/* File Upload */}
              <div>
                <Label htmlFor="files">Upload Files (Optional)</Label>

                <div className="mt-1 flex items-center justify-center w-full">
                  <label
                    className="
                  flex flex-col items-center justify-center 
                  w-full h-28 sm:h-32 
                  border-2 border-dashed 
                  border-muted-foreground/25 
                  rounded-lg cursor-pointer 
                  hover:border-primary/50 
                  transition-colors px-2
                "
                  >
                    <div className="flex flex-col items-center justify-center pt-4 pb-5 sm:pt-5 sm:pb-6">
                      <Upload className="h-7 w-7 sm:h-8 sm:w-8 text-muted-foreground mb-2" />

                      <p className="text-xs sm:text-sm text-muted-foreground">
                        <span className="font-semibold">Click to upload</span>{" "}
                        or drag & drop
                      </p>

                      <p className="text-[10px] sm:text-xs text-muted-foreground">
                        Documents, images up to 10MB
                      </p>
                    </div>

                    <input
                      id="files"
                      type="file"
                      multiple
                      onChange={handleFileUpload}
                      className="hidden"
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.gif"
                    />
                  </label>
                </div>

                {formData.files.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {formData.files.map((file, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="text-xs sm:text-sm"
                      >
                        {file.name}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="hero"
                size="lg"
                className="w-full bg-violet-600 hover:bg-violet-700 text-white text-base sm:text-lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </>
                )}
              </Button>

              <p className="text-[10px] sm:text-xs text-muted-foreground text-center">
                By submitting this form, you agree to our privacy policy and
                terms of service.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
